'use strict'


const {graphql,buildSchema}=require('graphql')

//definiendo el esquema
const schema=  `
    type Query{
     hello:String
    }
`