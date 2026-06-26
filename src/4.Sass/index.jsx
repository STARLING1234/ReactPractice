import './index.scss';

function index() {
    return (
        <div className="Sass">
            <form>
                <h1 className="sass-form-title">Registration Form</h1>
                <input type="text" placeholder="Username" required />
                <input type="email" placeholder="Email" required />
                <input type="password" placeholder="Password" required/>
                <button>Submit</button>
            </form>
        </div>
    )
}

export default index;