interface CardProps {
    title: string;
    value: number | string;
    style?: string; 
}
function Cards({ title, value, style }: CardProps) {
    return (

        <div className={`card  ${style} mb-3`}>
            <div className="card-body">
                <h5 className="card-title text-start">{title}</h5>
                <h1 className="card-text text-start">{value}</h1>
            </div>
        </div>
    )
}


export default Cards