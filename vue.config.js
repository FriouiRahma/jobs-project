const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,

  devServer: {
    hot: false,        // ❌ Désactive HMR
    liveReload: true   // ✔️ Active le rechargement automatique
  }
})