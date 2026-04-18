exports.success = (res, data, message = "success") => {
   return res.status(200).json({
    status: "succcess",
    message,
    data,
   })
}

exports.error = (res, message = "error", code = 500) => {
    return res.status(code).json({
        status: "error",
        message
    })
}