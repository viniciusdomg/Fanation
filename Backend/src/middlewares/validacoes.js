import { z } from 'zod';

const formatZodError = (error) => {
  const { fieldErrors } = error.flatten();
  const firstError = Object.values(fieldErrors).flat()[0];
  return firstError;
};

const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedError = formatZodError(error);
      return res.status(400).json({
        error: formattedError,
      });
    }
    next(error);
  }
};

const validateParams = (schema) => (req, res, next) => {
  try {
    schema.parse(req.params);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedError = formatZodError(error);
      return res.status(400).json({
        error: formattedError,
      });
    }
    next(error);
  }
};

export default {
  validate,
  validateParams
};