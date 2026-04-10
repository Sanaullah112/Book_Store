const validator = (schema) => async (req, res, next) => {
  try {
    const parseBody = await schema.parseAsync(req.body)
    req.body = parseBody;
    next();

  } catch (err) {

    const status = 401
    const extraDetails = err.errors[0].message;
    const message = "Fill The input Value Properly";
    // res.status(400).json({ msg: message });

    const error = {
      status,
      extraDetails,
      message,
    }
    console.log(error);
    next(error);
  }
};

export default validator;

