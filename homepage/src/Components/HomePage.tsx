import axios from "axios";
import { useEffect, useState } from "react";

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string, suite: string, city: string, zipcode: string, geo: {
            lat: string,
            lng: string
        }
    };
    phone: string,
    website: string,
    company: {
        name: string,
        catchPhrase: string,
        bs: string
    },
}
interface FormData {
    name: string;
    email: string;
    contact: string;
    password: string;
}
interface FormError {
    name?: string;
    email?: string;
    contact?: string;
    password?: string
}
interface TableStyle {
    border: string;
    width: string;
    borderCollapse: "collapse";
}
interface ThStyle {
    border: string;
    padding: string;
    backgroundColor: string;
    textAlign: "left" | "right" | "center";
}



const HomePage = () => {
    const [data, setData] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const [form, setForm] = useState<FormData>({
        name: "",
        email: "",
        contact: "XXXXXX0000",
        password: ""
    });
    const [formError, setFormError] = useState<FormError>({})
    const [showPassword, setShowPassword] = useState<boolean>(false);
    
    const showHide = () => {
        setShowPassword(!showPassword);
    }
   
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;

  setForm(prev => ({
    ...prev,
    [name]: value
  }));
    };

    const validateForm = (): boolean => {
        const errors: FormError = {};

        if (!form.name.trim()) {
            errors.name = "Name is required";
        } else if (form.name.length < 3) {
            errors.name = "Name must be at least 3 characters"
        }

        if (!form.email.trim()) {
            errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            errors.email = "Please enter a valid email"
        }

        if (!form.contact.trim()) {
            errors.contact = "Contact is required";
        } else if (!/^[0-9]{10}$/.test(form.contact)) {
            errors.contact = "Contact must be exactly 10 digits"
        }

        if (!form.password) {
            errors.password = "Password is required";
        } else if (form.password.length < 6) {
            errors.password = "Password must be at least 6 characters";

        }

        setFormError(errors);

        return Object.keys(errors).length ===0;
    }
    const handleSumbit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const isValid = validateForm();
        if(!isValid)
            return;
        console.log("form submitted:", form)
    }

    const fetch = async () => {
        try {
            setLoading(true);
            const result = await axios.get<User[]>("https://jsonplaceholder.typicode.com/users");
            console.log("result:", result?.data);
            setData(result?.data);
        }
        catch (error) {
            console.log(error)
            setError("Something went wrong");
        }
        finally { setLoading(false); }
    }


    useEffect(() => {
        fetch();
    }, []);

    if (loading) {
        return (<h2>Loading...</h2>)
    }
    if (error) {
        return (<h2>
            {error}
        </h2>)
    }

    const table: TableStyle = {
        border: "2px solid black",
        width: "100%",
        borderCollapse: "collapse",
    }
    const tableTh: ThStyle = {

        border: "1px solid black",
        padding: "10px",
        backgroundColor: "#f2f2f2",
        textAlign: "left",
    }

    return (
        <>
            <h2>Welcome to Home Page</h2>
            <h3>Thankyou for Your Support</h3>
            <h4>To Enroll for MicroFrontend, Click on the Courses button</h4>
            {/* Form to practice in ts */}
            {/* <form onSubmit={handleSumbit} style={{ display: "flex", justifyContent: "space-evenly", padding: "10px" }}>

                <div>
                    <input name="name" value={form.name} type="text" placeholder="Enter Name" onChange={handleChange} />
                    {formError.name && <p>{formError.name}</p>}
                </div>
                <div>
                    <input name="email" value={form.email} type="email" placeholder="Enter email" onChange={handleChange} />
                    {formError.email && <p>{formError.email}</p>}

                </div>
                <div>
                    <input name="contact" value={form.contact} type="number" placeholder="Enter Contact no." onChange={handleChange} />
                    {formError.contact && <p>{formError.contact}</p>}

                </div>
                <div>
                    <input name="password" value={form.password} type={showPassword ? "text" : "password"} placeholder="Enter password" onChange={handleChange} />
                    {formError.password && <p>{formError.password}</p>}

                </div>

                <button type="button" onClick={showHide}>{showPassword ? "Hide" : "Show"}</button>
                <button type="submit">Submit</button>
            </form> */}
            {/* below code for just api call try and show in table */}
            <table style={table}>
                <thead>
                    <tr >
                        <th style={tableTh}>S.No.</th>
                        <th style={tableTh}>Name</th>
                        <th style={tableTh}>Email</th>
                        <th style={tableTh}>username</th>
                        <th style={tableTh}>phone</th>
                    </tr>

                </thead>
                <tbody>
                    {!loading && data?.length > 0 && data?.map((item, index) => {
                        return (
                            <tr key={item?.id}>
                                <td style={tableTh}>{item?.id}.</td>
                                <td style={tableTh}>{item?.name}</td>
                                <td style={tableTh}>{item?.email}</td>
                                <td style={tableTh}>{item?.username}</td>
                                <td style={tableTh}>{item?.phone}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </>
    )
}
export default HomePage
