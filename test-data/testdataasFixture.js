const base = require('@playwright/test'); 

exports.customtest = base.test.extend({
    testdataFixture : 
    {
    email : "skull03rush@gmail.com",
    password : "Iamking@000",
    item : "ZARA COAT 3"
    },
}
);

