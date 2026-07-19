/*
ease:"back.out",
css clip
stagger:1,one by one
yoyo:true,


*/



// gsap.to("#box" , {

//     x:500,
//     repeat:-1,
//     duration:2,
//     delay:1,
//     ease:"back.out",
//     stagger:1

// })


// gsap.from("#star" , {
//     opacity:0,
//     backgroundColor:"green",
//     x:400,
//     delay:1,
//     duration:3,


// })

/*
 
var tl = gsap.timeline()


tl.to("#box" , {

    x:500,
    duration:3

})


tl.to("#star" , {
    
    x:500,
    duration:3,

})

*/


gsap.from("nav h3",{
    y:-50,
    duration:0.5,
    stagger:0.2,
    

})


gsap.to(".navbar" , {
    x:0,
    duration:3,
    backgroundColor:"violet",
    height:540,
    
})