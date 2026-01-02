import Joi from 'joi';

//user
export const registerSchema = Joi.object({
  username: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const updateUserSchema = Joi.object({
  username: Joi.string().min(3).max(30),
  email: Joi.string().email(),
  password: Joi.string().min(6)
}).min(1);

//task
export const taskSchema = Joi.object({
  title: Joi.string().trim().min(3).max(100)
    .messages({
      'string.empty': 'Title cannot be empty.',
      'string.min': 'Title should be at least 3 characters long.'
    }),
  description: Joi.string().trim().max(500).allow('', null),
  isCompleted: Joi.boolean()
});