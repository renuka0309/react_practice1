import PropTypes from "prop-types"
export default function Component(props){
    return(
        <>
         <p>{props.name} {props.age+5}</p>
        </>
    )
}
Component.propTypes={
    name: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
};