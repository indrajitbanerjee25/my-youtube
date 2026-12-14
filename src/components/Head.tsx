const Head = () => {
  return (
    <div className="grid grid-flow-col p-3 m-2 shadow-lg">
      <div className="flex col-span-1">
        <img
          className="h-8"
          alt="menu"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyKrYndHP-Rbk6Uu94R5AgjURWiUBEKIHdSHc2udrlhx_LsV_YnsyM5T8o&s=10"
        />

        <img
          className="h-8 mx-2"
          alt="youtube-logo"
          src="https://i.pinimg.com/736x/cb/f6/4c/cbf64cc832d04af9933737151e268828.jpg"
        />
      </div>
      <div className="col-span-10 text-center">
        <input
          type="text"
          className="w-1/2 border-2 px-3 py-2 rounded-l-full"
        />
        <button className="border-2 px-3 py-2 rounded-r-full">Search</button>
      </div>
      <div className="col-span-1">
        <img
          className="h-8"
          alt="user-icon"
          src="https://media.istockphoto.com/id/2171382633/vector/user-profile-icon-anonymous-person-symbol-blank-avatar-graphic-vector-illustration.jpg?s=612x612&w=0&k=20&c=ZwOF6NfOR0zhYC44xOX06ryIPAUhDvAajrPsaZ6v1-w="
        />
      </div>
    </div>
  );
};

export default Head;
