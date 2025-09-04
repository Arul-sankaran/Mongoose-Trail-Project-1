// mongoose load from library
const mongoose = require('mongoose');
//lets connect to mongoDB
mongoose.connect("mongodb://127.0.0.1:27017/testdb")

.then(async() => {
    const Person = mongoose.model("Person",{name: String, age: Number},"person");

    await Person.create({name: "Arul", age: 19, dept: "Agri", address: "Tirunelveli"});
    await Person.create({name: "Dinesh", age: 19,dept:"Commerce", address: "Tirunelveli"});
    await Person.create({name: "Sasi", age: 21,dept:"Agri", address: "Thoothukudi"});

    console.log("Two persons inserted");
    const allpeople = await Person.find();
    console.log("All People",allpeople);
    await Person.updateOne({name: "Sasi"},{age:30});
    console.log("Sasi Age becomes 30");
    const younger = await Person.find().sort({age:1}).limit(1);
    console.log("The Youngest Person",younger);
    await mongoose.disconnect();

})
.catch(err => console.error(err));