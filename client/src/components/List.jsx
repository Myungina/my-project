
function List({ className = '', ...props }) {
  return <ul className={`list ${className}`} {...props} />
}

export default List
