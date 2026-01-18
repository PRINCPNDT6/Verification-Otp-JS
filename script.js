const inputOtp = document.getElementById('input')
const inputOtpBtn = document.getElementById('snd-Otp-Btn')
const inputverify = document.getElementById('verify')
const verifyOtpBtn = document.getElementById('verify-otp-Btn')
const verifySection = document.getElementById('verify-Section')
const alertPara = document.getElementById('alert-para')

// get  otp
let generateOtp;
inputOtpBtn.addEventListener('click', ()=>{
    let inpVal = inputOtp.value.trim()
    if(inpVal === ''){
        alert('Enter Mobile/Email')
        alertPara.style.display = "block"
        verifySection.style.display = "none";
        
        return
        
    } 
    
    generateOtp = Math.floor(1000 + Math.random() *9000)
    inputOtp.value = '';
    console.log(generateOtp);
    alert(`OTP: ${generateOtp}`)
    alertPara.style.display = "none"
    
    // verifySection.style.display = 'block'
    verifySection.style.display = "block";
    inputverify.value = '';
    invalidOtp.style.display = "none"
    emptyOtp.style.display = "none"
      
      
    })
    
    const emptyOtp = document.getElementById('emptyOtp')
    const invalidOtp = document.getElementById('invalidOtp')
    // verify otp 
    verifyOtpBtn.addEventListener('click', ()=>{
        let otpVal = inputverify.value.trim()
        if(otpVal === ''){
            alert('please Enter OTP')
            emptyOtp.style.display = "block"
            invalidOtp.style.display = "none"
            
        } else if(Number(otpVal) === generateOtp){
            inputverify.value = '';
            alert('Varification SucessFull:')
            verifySection.style.display = "none";
            console.log( typeof otpVal);
            console.log(typeof generateOtp);
            
            
            
            
            
        }else{
            alert('Invalid Otp:')
            invalidOtp.style.display = "block"
            emptyOtp.style.display = "none"


     }
     
})