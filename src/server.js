const express=require('express');
const app=express();
app.use(express.json());
let employees=[{id:1,name:'Alice'}];
app.get('/employees',(req,res)=>res.json(employees));
app.post('/employees',(req,res)=>{const e={id:Date.now(),...req.body};employees.push(e);res.status(201).json(e);});
// TODO: PUT /employees/:id
// TODO: DELETE /employees/:id
// TODO: Authentication
app.listen(3000,()=>console.log('Server running'));
