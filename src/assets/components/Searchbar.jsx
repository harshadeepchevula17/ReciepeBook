import React from 'react'

const Searchbar=({value,isLoading,handlesubmit,onChange})=>{
    return(
        <form onSubmit={handlesubmit}>
            <input value={value} className="form-control" placeholder="Search Recipes
            " disabled={isLoading} onChange={onChange}></input>
            <input type="submit" className="btn" value="search" disabled={isLoading|| !value}></input>

        </form>
    )

}
  

export default Searchbar