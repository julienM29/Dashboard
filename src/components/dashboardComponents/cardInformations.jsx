import React from "react";
import PropTypes from "prop-types";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import Icon from "@mui/material/Icon";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const CardInformations = ({ color, title, count, percentage, icon }) => {
  return (
    <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
      <Box display="flex" justifyContent="space-between" pt={2} px={2}>
        <Box
          sx={{
            bgcolor: (theme) => theme.palette[color]?.light || theme.palette.grey[200],
            color: (theme) => theme.palette[color]?.main || theme.palette.text.primary,
            width: "3.5rem",
            height: "3.5rem",
            borderRadius: 2,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Icon fontSize="medium">{icon}</Icon>
        </Box>

        <Box textAlign="right">
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h4">{count}</Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 1 }} />

      {/* Bottom row: percentage + label */}
      <Box pb={2} px={2}>
        <Typography
          component="p"
          variant="body2"
          color="text.secondary"
          sx={{ display: "flex", gap: 0.5, alignItems: "center" }}
        >
          <Typography
            component="span"
            variant="body2"
            sx={{
              fontWeight: "bold",
              color: percentage.color
                ? (theme) => theme.palette[percentage.color]?.main || percentage.color
                : "inherit",
            }}
          >
            {percentage.amount}
          </Typography>
          {percentage.label}
        </Typography>
      </Box>
    </Card>
  );
};


export default CardInformations;
