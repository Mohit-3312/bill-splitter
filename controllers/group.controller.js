import User from "../models/user.model.js";
import Group from "../models/group.model.js";

const create = async (req, res) => {
  try {
    const { groupName, splitMode, members } = req.body;
    if (!groupName || !splitMode) {
      return res.status(400).json({ message: "all fields are required" });
    }
    if (
      typeof groupName !== "string" ||
      !groupName.trim() ||
      typeof splitMode !== "string" ||
      !splitMode.trim() ||
      !Array.isArray(members)
    ) {
      return res
        .status(400)
        .json({ message: "Please provide valid group details" });
    }
    const hasInvalidEmail = members.some(
      (m) => typeof m?.email !== "string" || !m.email.trim(),
    );
    if (hasInvalidEmail) {
      return res
        .status(400)
        .json({ message: "every member needs a valid email" });
    }

    const emails = members.map((m) => m.email.trim().toLowerCase());
    if (new Set(emails).size !== emails.length) {
      return res
        .status(400)
        .json({ message: "duplicate emails are not allowed" });
    }
    if (!["ITEMIZED", "GROUP_RATIOS"].includes(splitMode)) {
      return res.status(400).json({ message: "invalid splitMode" });
    }
    const users = await User.find(
      { email: { $in: emails } },
      { _id: 1, email: 1 },
    );

    const foundEmails = users.map((u) => u.email);

    const notFound = emails.filter((email) => !foundEmails.includes(email));

    const userIds = users.map((u) => u._id);

    const creator = req.user;

    const createdBy = creator._id;
    const status = "ACTIVE";

    const userIdByEmail = new Map(users.map((u) => [u.email, u._id]));
    if (splitMode === "GROUP_RATIOS" && notFound.length > 0) {
      return res
        .status(400)
        .json({ message: "email not found for the members", notFound });
    }
    const groupRatios =
      splitMode === "GROUP_RATIOS"
        ? members.map((m) => ({
            userId: userIdByEmail.get(m.email.trim().toLowerCase()),
            percentage: Number(m.percentage),
          }))
        : [];

    if (splitMode === "GROUP_RATIOS") {
      const hasBadPct = groupRatios.some(
        (g) =>
          !Number.isFinite(g.percentage) ||
          g.percentage < 0 ||
          g.percentage > 100,
      );
      if (hasBadPct) {
        return res
          .status(400)
          .json({ message: "percentage must be between 0 and 100" });
      }
      const sum = groupRatios.reduce((acc, g) => acc + g.percentage, 0);
      if (sum !== 100) {
        return res.status(400).json({ message: "percentage must total 100%" });
      }
    }
    const pendingMembers = userIds.filter(
      (id) => String(id) !== String(createdBy),
    );
    const groupData = {
      createdBy,
      members: [createdBy],
      groupName: groupName.trim(),
      splitMode,
      pendingMembers,
      status,
      groupRatios,
    };

    const createdGroup = await Group.create(groupData);
    if (!createdGroup) {
      return res.status(400).json({ message: "not created" });
    }
    return res
      .status(201)
      .json({ message: "group created", notFound, group: createdGroup });
  } catch (error) {
    console.log("error", error);
    return res.status(400).json({ message: "work in progress" });
  }
};

export { create };
