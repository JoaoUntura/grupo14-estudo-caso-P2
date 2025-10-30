const express = require('express')
const path = require('path')
const session = require('express-session')

const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, '../renderer/views'))
app.use(express.static(path.join(__dirname, '../renderer/public')))

app.use(express.urlencoded({extended:false}))
app.use(express.json());

app.use(session({
    secret: 'segredo-super-seguro',
    resave: false,
    saveUninitialized: false,
}))


const homeRouter = require('./routers/home')
const detalhesRouter = require('./routers/detalhes')
app.use('/', homeRouter)
app.use('/detalhes', detalhesRouter)



app.listen(4040, ()=> {
    console.log('Servidor inicializado em http://localhost:4040')
})