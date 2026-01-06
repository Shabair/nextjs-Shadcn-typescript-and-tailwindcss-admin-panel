import { AppBarChart } from "@/components/charts/BarChart";
import { AppLineChart } from "@/components/charts/LineChart";
import { AppPieChart } from "@/components/charts/PieChart";
import CardList from "@/components/customUi/CardList";
import { GameCard } from "@/components/customUi/GameCard";
import TODOList from "@/components/customUi/TODOList";

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2"><AppBarChart /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><CardList title={"Latest Content"}/></div>
      <div className="bg-primary-foreground p-4 rounded-lg sm:col-span-2 lg:col-span-1"><AppPieChart /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><TODOList /></div>
      <div className="bg-primary-foreground p-4 rounded-lg 2xl:col-span-2"><AppLineChart /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><CardList title={"Popular Content"}/></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><GameCard /></div>
    </div>
  );
}
