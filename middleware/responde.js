const successRes = (res, code, op, data) => {
    let statu = op + " success!"
    if(!data) return res.status(code).json({status: statu});
    return res.status(code).json({status: statu, data: data});
}

const errourRes = (res, code, op) => {
    let statu  = op+" failed!"
    return res.status(code).json({ status: statu});
}

module.exports = { successRes, errourRes};