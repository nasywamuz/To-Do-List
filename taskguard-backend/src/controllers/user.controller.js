export default function createUserController({userService, security }) {
    return {
        async getAll(req, res) {
            try {
                const users = await userService.getAllUsers();
                res.status(200).json({
                    status: "success",
                    data: users
                });
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        },

        async getById(req, res) {
            try {
                const user = await userService.getUserById(req.params.id);
                res.status(200).json({
                    status: "success",
                    data: user
                });
            } catch (error) {
                const statusCode = error.message === "User not found" ? 404 : 500;
                res.status(statusCode).json({ message: error.message });
            }
        },

        async register(req, res) {
            try {
                const newUser = await userService.registerUser(req.body);
                res.status(201).json({
                    status: "success",
                    message: "User registered successfully",
                    data: {
                        id: newUser.id,
                        email: newUser.email,
                        username: newUser.username
                    }
                });
            } catch (error) {
                res.status(400).json({ message: error.message });
            }
        },

        async login(req, res){
            try {
                const {email, password} = req.body;
                const user = await userService.loginUser(email, password)
                const token = security.generateToken({
                    id: user.id,
                    email: user.email
                })
            
                res.status(200).json({
                    status:"success",
                    message:"Login Successful",
                    data: {token}
                });
            } catch (err){
                res.status(401).json({status:"failed", message: err.message})
            }
        },

        async update(req, res) {
            try {
                const updatedUser = await userService.updateUser(req.params.id, req.body);
                res.status(200).json({
                    status: "success",
                    message: "User updated successfully",
                    data: updatedUser
                });
            } catch (error) {
                res.status(400).json({ message: error.message });
            }
        },

        async delete(req, res) {
            try {
                const currentUserId = req.user.id;
                await userService.deleteUser(currentUserId);
                res.status(200).json({
                    status: "success",
                    message: "Your account and all associated tasks have been successfully deleted"
                });
            } catch (error) {
                res.status(400).json({
                    status: "failed",
                    message: "We encountered an issue while trying to delete your account"
                });
            }
        }
    };
}