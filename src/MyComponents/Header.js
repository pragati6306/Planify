import React from 'react'
import PropTypes from 'prop-types'

export default function Header(props){
   return(<nav>

   </nav>
    
   )
}
Header.defaultProps={
   title: "Your title here",
   searchBar: PropTypes.bool
}

Header.propTypes ={
title: PropTypes.string,
searchBar: PropTypes.bool.isRequired
}