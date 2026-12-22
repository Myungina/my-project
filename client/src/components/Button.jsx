// <Button onClick={...}>확인</Button>
// <Button className="outline">취소</Button>
function Button({ className = '', ...props }) {
  return <button type="button" className={`button ${className}`} {...props} />
}

export default Button
