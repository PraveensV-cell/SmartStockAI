import Card from "../ui/Card";

const models = [
  {
    name: "XGBoost",
    rmse: "0.82",
    r2: "96.4%"
  },
  {
    name: "LightGBM",
    rmse: "0.87",
    r2: "95.8%"
  },
  {
    name: "CatBoost",
    rmse: "0.91",
    r2: "95.1%"
  },
  {
    name: "Random Forest",
    rmse: "1.12",
    r2: "93.8%"
  }
];

function ModelPerformance() {

  return (

    <Card>

      <h2 className="text-xl font-bold mb-6">

        Model Performance

      </h2>

      <table className="w-full">

        <thead>

          <tr className="text-slate-400">

            <th className="text-left pb-3">
              Model
            </th>

            <th>
              RMSE
            </th>

            <th>
              R²
            </th>

          </tr>

        </thead>

        <tbody>

          {models.map((model, index) => (

            <tr
              key={index}
              className="border-t border-slate-800"
            >

              <td className="py-4">
                {model.name}
              </td>

              <td className="text-center">
                {model.rmse}
              </td>

              <td className="text-center text-green-400">
                {model.r2}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </Card>

  );

}

export default ModelPerformance;