export default function createUserService({userRepo, security}) {
  return {
    async getUserById(id) {
      const user = await userRepo.findUserById(id);
      if (!user) throw new Error("User not found");
      return user;
    },

    async registerUser(user) {
      const existingUser = await userRepo.findUserByEmail(user.email);
      if (existingUser) {
        throw new Error("This email address is already registered");
      }

      const hashedPassword = await security.hashPassword(user.password);

      return await userRepo.create({
        ...user,
        password: hashedPassword,
      });
    },

    async loginUser(email, password) {
      const user = await userRepo.findUserByEmail(email);
      if (!user) {
        throw new Error("No account found with this email address");
      }
      
      const isMatch = await security.verifyPassword(password, user.password);
      if (!isMatch) {
        throw new Error("The password you entered is incorrect");
      }
      return user;
    },

    async updateUser(id, updateData) {
      const toUpdate = { ...updateData };
      if (toUpdate.password) {
        toUpdate.password = await security.hashPassword(toUpdate.password);
      }
      return await userRepo.update(id, toUpdate);
    },

    async deleteUser(id) {
      const user = await userRepo.findUserById(id);
      if (!user) throw new Error("Unable to delete: User not found");
      return await userRepo.remove(id);
    }
  };
}