export default function SummaryCard({ title, amount }) {
  return (
    <div className="card premium-card animate">
      {" "}
      <h4>{title}</h4>
      <h2 className={amount < 0 ? "negative" : "positive"}>
        ₹{Math.abs(amount)}
      </h2>
      {title === "Balance" && (
        <p className={amount < 0 ? "negative" : "positive"}>
          {amount < 0 ? "Loss" : "Profit"}
        </p>
      )}
    </div>
  );
}
