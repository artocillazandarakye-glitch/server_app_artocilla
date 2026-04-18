const db = require("../config/db");

exports.getAllProducts = async(db) => {
    const [rows] = await db.query("SELECT * FROM tblproducts");
    return rows;
};

exports.createProduct = async (data) => {
    const { product, category} = data;

    const [result] = await db.query(
        "INSERT INTO tblproducts (product, category) VALUES (?, ?)",
        [product, category]
    );

    return result;
};