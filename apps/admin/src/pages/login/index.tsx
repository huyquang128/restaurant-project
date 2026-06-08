function Login() {
    
    return (
        <div className='w-full min-h-screen flex items-center justify-center'>
            <div className='p-5 bg-amber-100'>
                <div className='text-center mb-5'>login admin</div>

                <form action='' className='flex flex-col'>
                    <label htmlFor='' className='flex flex-col'>
                        <span className='py-2'>Tài khoản</span>
                        <input type='text' name='' id='' className='border' />
                    </label>

                    <label htmlFor='' className='flex flex-col'>
                        <span className='py-2'>Mật khẩu</span>
                        <input
                            type='password'
                            name=''
                            id=''
                            className='border'
                        />
                    </label>

                    <button>Đăng nhập</button>
                </form>
            </div>
        </div>
    );
}

export default Login;
