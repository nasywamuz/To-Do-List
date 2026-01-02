export default function createUserRepository ({prisma}){
    return {
        async findUserByEmail(email){
            return await prisma.user.findUnique({
                where: {email: email},
            });
        },

        async findUserById(id){
            return await prisma.user.findUnique({
                where: {id: id},
                include: {tasks: true},
            });
        },

        async create(user){
            return await prisma.user.create({
                data: {
                    email: user.email,
                    password: user.password,
                    username: user.username
                },
            });
        },

        async update(id, data){
            return await prisma.user.update({
                where: {id: id},
                data: data,
            });
        },

        async remove(id){
            return await prisma.user.delete({
                where: {id: id}
            });
        },
    };
}