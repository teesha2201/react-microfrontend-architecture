const {dependencies} = require("./package.json");
module.exports = {
    name:"",
    filename:"remoteEntry.js",
    remotes:{
        mainpage:"mainpage@http://localhost:3002/remoteEntry.js",
        coursepage:"coursepage@http://localhost:3001/remoteEntry.js"
    },
    exposes:{},
     shared:{
        ...dependencies,
        react:{
        singleton: true,
        import:"react",
        shareScope:"default",
        requiredVersion:dependencies.react,
    },
    "react-dom":{
        singleton:true,
        requiredVersion: dependencies["react-dom"],
    },
    }
}