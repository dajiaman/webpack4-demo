'use strict'
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')

module.exports = merge(prodEnv, {
  NODE_ENV: '"development"',
  // // BASE_API: '"http://127.0.0.1:9095"'
  // BASE_API: '"http://172.16.20.195:9095"'// 栓儿子
  // BASE_API: '"http://172.16.8.43:9095"'//
  BASE_API: '"http://172.16.20.40:9095"' //测试
})
