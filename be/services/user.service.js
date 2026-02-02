import User from '../models/user.model.js';

export const createUser = async ({ email, password, dob, name, isMale, address, image }) => {
    try {
        const user = User.create({ email, password, dob, name, isMale, address, image });
        return user;
    } catch (err) {
        console.log(err);
        return false;
    }
};

export const checkEmail = async (email) => {
    try {
        const user = await User.findOne({ email });
        return user;
    } catch (error) {
        console.log(error);
        return false;
    }
};

export const findUser = async (email) => {
    try {
        const user = await User.findOne({ email: email });
        return user;
    } catch (err) {
        console.log(err);
        return false;
    }
};
export const findUserById = async (_id) => {
  try {
    const user = await User.findOne({ _id });
    return user;
  } catch (err) {
    console.log(err);
    return false;
  }
};
export const updateAgent = async (email) => {
    try {
        const user = await User.updateOne(email);
        return user;
    } catch (err) {
        console.log(err);
        return false;
    }
}


export const searchUserByName = async (name) => {
    try {
        const user = await User.find({ name: { $regex: name, $options: 'i' } });
        return user;
    } catch (err) {
        console.log(err);
        return false;
    }
}

export const updateUser = async (field, value, _id) => {
    try {
        const userU = await User.updateOne({ _id }, { $set: { [field]: value } });
        let user;
        if (userU.modifiedCount === 1) {
            user = await User.findOne({ _id })
        }
        return user;
    }
    catch (err) {
        console.log(err);
        return false;
    }

}


export const findAllUser = async () => {
    try {
        const user = await User.find({});
        return user;
    } catch (err) {
        console.log(err);
        return false;
    }
}

export const updateTimeLogin = async (_id, time) => {
  try {
    const userU = await User.updateOne({ _id }, { $push: { last3Time: time } });
    let user;
    if (userU.modifiedCount === 1) {
      user = await User.findOne({ _id });
    }
    return user;
  } catch (error) {
    console.log(error);
    return false;
  }
};