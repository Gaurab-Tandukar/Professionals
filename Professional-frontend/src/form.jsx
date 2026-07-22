function RegistrationForm() {
    return (
        <>
            <h1> Register a New Account. </h1>
            <form>
                <div className="nameInput">
                    <label>Enter Name: </label>
                    <input type="text" name="name" />
                </div>
                <div className="emailInput">
                    <label>Enter Email: </label>
                    <input type="email" name="email" />
                </div>
                <div className="passwordInput">
                    <label>Enter Password: </label>
                    <input type="password" name="password" />
                </div>
                <button type="submit">Register</button>
            </form>
        </>

        // name = String(document.querySelector('input[name="name"]').value);
    )
}

export default RegistrationForm;