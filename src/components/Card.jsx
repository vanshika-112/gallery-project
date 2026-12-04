const Card = (props) => {
  return (
    <div>
        <a href={props.elem.url} target='_blank'>
          <div className='h-50 w-50 overflow-hidden rounded-xl'>
            <img className='h-full w-full ocject-cover' src={props.elem.download_url} />
          </div>
          <h2 className='text-center font-bold'>{props.elem.author}</h2>
        </a>
    </div>
  )
}

export default Card