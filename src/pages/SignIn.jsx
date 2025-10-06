import React from 'react'

function SignIn() {

  return (
    <>
 <div className='container-fluid d-flex align-items-center justify-content-center' style={{height:'100vh'}} >
    <div className='w-50 border shadow p-4 row'>
        <div class="form-floating mb-3">
          <input type="email" class="form-control text-primary" id="floatingInput" placeholder="name@example.com"/>
          <label for="floatingInput">Email address</label>
        </div>
        <div class="form-floating">
          <input type="password" class="form-control text-primary" id="floatingPassword" placeholder="Password"/>
          <label for="floatingPassword">Password</label>
        </div>
        <div>
            <button className='btn btn-primary m-3'>SignIn</button>
        </div>
    </div>
    </div>
    </>
  )
}

export default SignIn
