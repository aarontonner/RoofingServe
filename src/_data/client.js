module.exports = {
    name: "RoofingServe",
    email: "info@roofingserve.com",
    phoneForTel: "857-201-3936",
    phoneFormatted: "(857) 201-3936",
    address: {
        lineOne: "",
        lineTwo: "",
        city: "",
        state: "",
        zip: "",
        country: "US",
        mapLink: "https://www.google.com/maps/d/u/0/edit?mid=1k7wgxW54ctxxOwuGSDnSpTrJjERzePw&usp=sharing",
    },
    socials: {
        facebook: "https://www.facebook.com/",
        instagram: "https://www.instagram.com/",
    },
    //! Make sure you include the file protocol (e.g. https://) and that NO TRAILING SLASH is included
    domain: "https://www.roofingserve.com",
    // Passing the isProduction variable for use in HTML templates
    isProduction: process.env.ELEVENTY_ENV === "PROD",
};
