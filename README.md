
# 📧 Sign-Up Form Project  

## 📝 Description  
This is a **responsive sign-up form** project built using **HTML, CSS, and JavaScript**.  
It allows users to enter their email addresses to subscribe to a monthly newsletter.  
The project includes input validation using JavaScript and displays a success message after submission.

---

## ⚙️ Features  
- 📱 Fully responsive design (works on desktop, tablet, and mobile).  
- 🎨 Modern card layout with clean typography.  
- ✉️ Email validation before submission.  
- ✅ Success confirmation page with dismiss button.  
- 💡 Smooth hover effects and gradient transitions on the button.

---

## 🧩 Technologies Used  
- **HTML5** → for structure and layout.  
- **CSS3 (Flexbox & Media Queries)** → for styling and responsiveness.  
- **JavaScript (DOM manipulation)** → for form validation logic.  
- **Google Fonts** → for modern typography.  
- **Bootstrap (CDN)** → for optional responsive support and scripts.  

---

## 📂 Project Structure  
```
SignUpForm/
│
├── index.html                # Main sign-up form page
├── verified.html             # Success message page
│
├── css/
│   └── style.css             # All styling rules
│
├── js/
│   └── main.js               # Email validation script
│
├── img/
│   ├── illustration-sign-up-desktop.svg
│   ├── icon-success.svg
│   ├── icon-list.svg
│   └── favicon-32x32.png
│
└── README.md                 # Project documentation
```

---

## 💻 How It Works  
1. The user enters their email address into the input field.  
2. When they click **"Subscribe to monthly newsletter"**, the `validate()` function runs.  
3. JavaScript checks:
   - If the field is empty → shows “Enter your email please”.
   - If the email is invalid (missing `@` or `.com`) → shows “Enter your email correctly”.
4. If the email passes validation → redirects to `verified.html`.  
5. The verified page displays a success message with a **Dismiss button**.

---

## 🧠 Validation Logic (JavaScript)
```javascript
function validate(){
    var email = document.getElementById("email").value;
    var result = document.getElementById("result");

    result.setAttribute("class", "new");

    if(email == ""){
        result.innerHTML = "Enter your email please";
        return false;
    } else if(email.indexOf("@",3) == -1 && email.indexOf(".com") == -1){
        result.innerHTML = "Enter your email correctly";
        return false;
    }
}
```

---

## 🎨 Design Notes  
- **Flexbox** used for card layout alignment.  
- **Media queries** ensure responsive resizing on smaller screens.  
- **.btn:hover** adds a subtle gradient animation effect.  
- The **color palette** uses calm tones of navy and white for a professional look.

---

## 🚀 How to Run  
1. Download or clone the project:  
   ```bash
   git clone https://github.com/yourusername/SignUpForm.git
   ```
2. Open `index.html` in your browser.  
3. Try entering different email addresses to test the validation.  

---

## 👨‍💻 Author  
**Mahmoud Mostafa Abdul Aziz Ahmed**  
Computer and Information Student – Zagazig University  
