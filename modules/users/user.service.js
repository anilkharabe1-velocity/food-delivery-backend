import User from "./user.model.js";

export const getAllUserService = async (query) => {
  const { limit, skip, sort, ...filter } = query;
  return await User.find(filter)
    .select("-passwordHash")
    .limit(Number(limit))
    .skip(Number(skip))
    .sort(sort); // 1/-1
};

export const createUserService = async (data) => await User.insertOne(data);

export const getUserByEmailService = async (email) =>
  await User.findOne({ email });

export const getUserByIdService = async (id) =>
  await User.findById(id).select("-passwordHash");

export const updateUserByIdService = async (id, data) => {
  return await User.findByIdAndUpdate(id, data, {
    runValidators: true,
    returnDocument: "after",
  });
};

export const deleteUserByIdService = async (id) =>
  await User.findByIdAndDelete(id);
