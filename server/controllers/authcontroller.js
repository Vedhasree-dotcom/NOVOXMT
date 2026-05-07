const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async(req, res) => {
    const {email, password} = req.body;
    
    const hashedPassword = await bcrypt.hashedPassword(password, 10);


    try {
        const user = await User.findOne({email: User.email, password: hashedPassword})

        if(!user) {
            return res.status(400).json({message: 'Invalid credentials'})
        }
        
        const token = jwt.sign({id: user._id}, 'secretkey', {expiresIn: '1h'})
        res.json({token})
    
    } catch (error) {
        res.status(500).json({message: 'Server error'})}
        
}