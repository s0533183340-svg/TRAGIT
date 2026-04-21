import {createClient} from "https://esm.sh/@supabase/supabase.js"
export const supabase =createClient(
    "https://ivkpjabmiolwkucakpuv.supabase.co",
    
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml2a3BqYWJtaW9sd2t1Y2FrcHV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE3NzYxNDAsImV4cCI6MjA4NzM1MjE0MH0.MDCoZhjxISIzY28w9NPaNp3U3ENFrKVVebb2HLfNyTg"
)
async function fetchCategories(){
    const {data,error} = await supabase
    .from("categories")
    .select("*")

    console.log({data,error});    
}


async function login(email, pass) {
    const {data,error} = await supabase.auth.signInWithOtp({
        email: email,
        password: pass
    });

    if(error)
        console.log("שגיאה: ", error.message);
    else
    {
        console.log("ההתחברות הצליחה: ", data.user);
        fetchCategories();
    }       
}


document.getElementById("loginBtn").addEventListener("click", async() => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    await login(email, password);
})