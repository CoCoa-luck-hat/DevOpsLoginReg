const express = require('express')
const router = express.Router()
const { pool } = require('../Database/connentMysql')
const { LoginValidator, RegisterValidator } = require('../Middleware/Validator')
const { VerifyToken } = require('../Middleware/VerifyToken')
const jwt = require("jsonwebtoken")
const { validationResult } = require("express-validator")

router.post('/register', RegisterValidator, async (req, res) => {
    const Vaildator_error = validationResult(req)
    if (!Vaildator_error.isEmpty()) {
        return res.status(400).json({
            validator: Vaildator_error.array()
        })

    }
    try {
        const { username, full_name, password, email } = req.body
        const [row] = await pool.execute("SELECT * FROM `users` WHERE email = ?", [email])
        if (row.length >= 1) {
            return res.status(409).json({
                message: 'อีเมลนี้มีอยู่แล้ว'
            })
        } else {
            const response = await pool.execute("INSERT INTO `users` (`user_id`, `username`, `password`, `full_name`, `email`, `role`, `created_at`) VALUES (NULL, ?, ?, ?, ?, 'user', CURRENT_TIMESTAMP)",
                [username, password, full_name, email])
            res.status(201).json({
                message: 'สมัครสมาชิกสำเร็จ'
            })
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'เกิดข้อผิดพลาดบางอย่างจากเซิฟเวอร์'
        })
    }
})

router.post('/login', LoginValidator, async (req, res) => {
    const Vaildator_error = validationResult(req)
    if (!Vaildator_error.isEmpty()) {
        return res.status(400).json({
            validator: Vaildator_error.array()

        })


    }
    try {
        const { password, email } = req.body
        const [row] = await pool.execute("SELECT * FROM `users` WHERE email = ? AND password = ?", [email, password])
        if (row.length >= 1) {
            const user = row[0]
            const token = jwt.sign({ user_id: user.user_id, email: user.email, role: user.role }, process.env.TOKEN_KEY, { expiresIn: '1h' })
            return res.status(200).json({
                message: 'เข้าสู่ระบบสำเร็จ',
                user: user,
                token: token,
            })
        } else {
            res.status(404).json({
                message: 'อีเมลหรือรหัสผ่านผิด'
            })
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'เกิดข้อผิดพลาดบางอย่างจากเซิฟเวอร์'
        })
    }
})

router.get('/profile', VerifyToken, async (req, res) => {
    try {
        const { email } = req.user
        const [row] = await pool.execute("SELECT * FROM `users` WHERE email = ?", [email])
        if (row.length >= 1) {
            const user = row[0]
            return res.status(200).json({
                user: user,
                token: req.token,
            })
        } else {
            res.status(404).json({
                message: 'กรุณาเข้าสู่ระบบใหม่'
            })
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'เกิดข้อผิดพลาดบางอย่างจากเซิฟเวอร์'
        })
    }
})


module.exports = router