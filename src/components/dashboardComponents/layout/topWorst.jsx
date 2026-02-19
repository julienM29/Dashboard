import { Card, CardHeader, CardContent, Divider } from "@mui/material";
import RankingColumn from "./rankingProduct";
import {
  topProducts,
  worstProducts,
} from "../../../data/topWorst/dataTopWorst";
import { useDarkMode } from "../../../darkModeContext";

const mapProductsToItems = (products) =>
  products.map((p) => ({
    id: p.id,
    content: (
      <div className="flex items-center gap-3">
        <img
          src={p.image}
          alt={p.name}
          className="w-10 h-10 rounded-md object-cover"
        />
        <div>
          <p className="font-medium">{p.name}</p>
          <p className="text-sm text-gray-500">{p.subtitle}</p>
        </div>
      </div>
    ),
  }));
export default function TopWorstCard() {
  const { darkMode } = useDarkMode();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-md:justify-items-center gap-4 mt-2">
      <Card
        className="col-span-1 "
        sx={{
          borderRadius: 2,
          bgcolor: darkMode ? "grey.800" : "common.white",
          width: {
            xs: "100%", // mobile
            sm: "85%", // sm et plus petit que md
            md: "100%", // md et plus
          },
        }}
      >
        <CardContent className="flex gap-8">
          <RankingColumn
            darkMode={darkMode}
            title="Produits les plus vendus"
            items={mapProductsToItems(topProducts)}
            color="success"
          />
        </CardContent>
      </Card>
      <Card
        className="col-span-1  "
        sx={{
          borderRadius: 2,
          bgcolor: darkMode ? "grey.800" : "common.white",
          width: {
            xs: "100%", // mobile
            sm: "85%", // sm et plus petit que md
            md: "100%", // md et plus
          },
        }}
      >
        <CardContent className="flex gap-8">
          <RankingColumn
            darkMode={darkMode}
            title="Produits les moins performants"
            items={mapProductsToItems(worstProducts)}
            color="error"
          />
        </CardContent>
      </Card>
      <Card
        className="col-span-1  "
        sx={{
          borderRadius: 2,
          bgcolor: darkMode ? "grey.800" : "common.white",
          width: {
            xs: "100%", // mobile
            sm: "85%", // sm et plus petit que md
            md: "100%", // md et plus
          },
        }}
      >
        <CardContent className="flex gap-8">
          <RankingColumn
            darkMode={darkMode}
            title="Produits les plus consultés"
            items={mapProductsToItems(worstProducts)}
            color="normal"
          />
        </CardContent>
      </Card>
    </div>
  );
}
