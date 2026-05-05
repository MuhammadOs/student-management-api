(function(context,modeName, definition){
    //if in node environment
    if(typeof module != "undefined" && module.exports) {
        module.exports = definition();
    }
    //global
    //module
    //module.exports
    else {
            //if window
            //window obj
            context[modeName] = definition();
    }


}(this,"shoppingCartCustMod", function(){
    const api = {
        name: "Shopping Cart",
        description: "Add items to card and get total amout of payment"
    }
    
    return api;
}))