import { Stack } from "@mui/material";

const TopAgentCard = () => {
  return (
    <Stack className={"top-agent-card"}>
      <img src="/img/profile/girl.svg" alt="Martin" />
      <strong>Martin</strong>
      <span>Agent</span>
    </Stack>
  );
};

export default TopAgentCard;
