import "./card.css"

type ShrubCardProps = {
    image: string;
    title: string;
    description: string;
};

export default function ShrubCard({image, description, title}: ShrubCardProps) {
    return (
        <div className="card">
            <div className="left">
                <img src={image}></img>
                <p>{title}</p>
            </div>
            <div className="right">
                <p>{description}</p>
            </div>
        </div>
    );
  }