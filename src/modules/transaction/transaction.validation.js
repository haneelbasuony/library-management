import Joi from 'joi';

export const borrowSchema = Joi.object({
  userId: Joi.string().required(),
  bookId: Joi.string().required(),
});

export const returnSchema = Joi.object({
  id: Joi.string().required(),
});
