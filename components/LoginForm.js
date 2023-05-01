import React, { useState, useEffect } from 'react';
import {logIn} from '../api/authApi';
import Router from 'next/router';
import isEmpty from '../utils/is-empty';
import Image from 'next/image';

const LoginForm = () => {
    const [loginFormData, setloginFormData] = useState({
        email: '',
        password:'',
        isSuccess: '',
        respmessage: '',
        errors: {},
        redirectToReferer: false,
        loading: false,
        
    });
    // const [countries, setCountries] = useState(COUNTRIES);
    const {
        email,
        password,
        message,       
        isSuccess,
        respmessage,
        errors,
        redirectToReferer,        
        loading
    } = loginFormData;
    const handleChange = e => {
        const value = e.target.value;
        
        return setloginFormData({...loginFormData, errors: {},[e.target.name]: value})
    }
    const handleSubmit = e => {
        e.preventDefault();
       setloginFormData({...setloginFormData,loading:true});
       logIn(loginFormData).then(data => {
            if(data.status){
                setloginFormData({...loginFormData, email:'',password: '', loading:false,isSuccess: true,errors:{}, respmessage: 'Message sent successfully'});
                // toast.success('Message sent successfully',{
                //     position: "top-right",
                //     autoClose: 5000,
                //     hideProgressBar: false,
                //     closeOnClick: true,
                //     pauseOnHover: true,
                //     draggable: true,
                //     });
            }else{
                setloginFormData({...loginFormData, loading:false,isSuccess: false, errors:data.errors, respmessage: data.message})
            }
            
           // Router.push('/auth/manage-blog');
        })
        .catch(err => {
            console.log(err);
            setloginFormData({...loginFormData, loading:false,isSuccess: false, respmessage: 'Some thing went wrong!'})
        })
    }
     const showFieldError = (field) => (
        errors && errors[field] != undefined && (<span className="invalid-feedback d-block">{errors[field]}</span>)
     )
        const showSubmitButton = () => {
            return loading ? (
            <button type="submit" className="btn btn-primary" disabled="disabled">
                Sending</button>
            ) : (
                <button type="submit" className="btn btn-primary" >Submit</button>
            )
        }
        
    const Form = () => (
        <div className="form">
            
            <form onSubmit={handleSubmit}>  
            <div className="form-group">
                <div className="">
                    <label htmlFor="email">Email *</label>
                    <input type="text" name="email" className="form-control" placeholder="Enter you email" value={email} onChange={handleChange}/>
                   {showFieldError('email')}                
                </div>
            </div>
            <div className="form-group">
                <div className="">
                    <label htmlFor="password">Password *</label>
                    <input type="text" name="password" className="form-control" placeholder="Enter you password" value={email} onChange={handleChange}/>
                   {showFieldError('password')}                
                </div>
            </div>
            
            <span style={{fontSize:'13px', color:'red', display:'block', marginBottom:'12px'}}>* marked fields are mandatory.</span>

            <div className="form-group">
                <div className="">
                {showSubmitButton()}
                </div>
            </div>
            { isEmpty(errors) && isSuccess && (<div className="alert alert-success">{respmessage}</div>)}
            { !isEmpty(errors) && !isSuccess && (<div className="alert alert-danger">{respmessage}</div>)}
            </form>
        </div>
    )
    return (
        <div>
            {Form()}
        </div>
    )
}

export default LoginForm;
