import { pool } from '../config/database.js';

// GET
export const getProductos = async (req, res) => {
    const [rows] = await pool.query('CALL sp_listar_productos()');
    res.json(rows[0]);
};

// GET ID
export const getProducto = async (req, res) => {
    const [rows] = await pool.query(
        'SELECT * FROM productos WHERE id=?',
        [req.params.id]
    );

    if (rows.length === 0) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }

    res.json(rows[0]);
};

// POST
export const createProducto = async (req, res) => {
    const { nombre, precio, stock, categoria_id } = req.body;

    if (!nombre || precio <= 0 || stock < 0) {
        return res.status(400).json({ mensaje: 'Datos inválidos' });
    }

    await pool.query('CALL sp_insertar_producto(?,?,?,?)',
        [nombre, precio, stock, categoria_id]);

    res.json({ mensaje: 'Producto creado' });
};

// PUT
export const updateProducto = async (req, res) => {
    const { nombre, precio, stock, categoria_id } = req.body;

    const [result] = await pool.query(
        'CALL sp_actualizar_producto(?,?,?,?,?)',
        [req.params.id, nombre, precio, stock, categoria_id]
    );

    res.json({ mensaje: 'Producto actualizado' });
};

// DELETE
export const deleteProducto = async (req, res) => {
    await pool.query('CALL sp_eliminar_producto(?)', [req.params.id]);
    res.json({ mensaje: 'Producto eliminado' });
};