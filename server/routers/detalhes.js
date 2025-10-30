const express = require('express')
const router = express.Router()
const ordemServicoServices = require('../services/OrdemServico')


router.get('/:id', async(req,res) =>{
    const id = req.params.id
    const response = await ordemServicoServices.findById(id)
    const ordem = response.validated ? response.values : null

    res.render('detalhes', {ordem})
})





module.exports = router