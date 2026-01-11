import prisma from "../DB/db.config.js";

export const createUser = async (req, res) => {
  const { name, email, password } = req.body;

  const findUser = await prisma.user.findUnique({
    where: { email: email }
  });

  if (findUser) {
    return res.status(409).json({
      message: "Email already taken, try a new one"
    });
  }

  const newUser = await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: password
    }
  });

  return res.status(201).json({
    data: newUser,
    message: "User created"
  });
};
