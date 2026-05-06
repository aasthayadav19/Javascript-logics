var rect  = document.querySelector("#main")

rect.addEventListener("mousemove" ,function(details){
    var RectangleLocation = rect.getBoundingClientRect()
 
    var insideval = details.clientX - RectangleLocation.left

    if(insideval < RectangleLocation.width/2){
        var redcolor = gsap.utils.mapRange(
            0,
            RectangleLocation.width / 2,
            255,
            0,
            insideval
        );
        gsap.to(rect, {
            backgroundColor: `rgb(${redcolor} , 0,0)`,
            ease: Power4, 
        })
    }
    else {
         var bluecolor = gsap.utils.mapRange(
            RectangleLocation.width / 2,
            RectangleLocation.width,
            0,
            255,
            insideval
        );
        gsap.to(rect, {
            backgroundColor: `rgb( 0,0, ${bluecolor} )`,
            ease: Power4, 
        })
    }
})

rect.addEventListener("mouseleave", function(){
  gsap.to(rect, {
    backgroundColor: "white"
  })
});