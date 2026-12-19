library ieee;
use ieee.std_logic_1164.all;

entity Freq_divider is
    generic (
        DIV : integer := 50000000
    );
    port (
        clk_in, reset : in  std_logic;
        clk_out       : out std_logic
    );
end Freq_divider;

architecture behavior of Freq_divider is
    signal cnt : integer range 0 to DIV-1;
begin
    process (clk_in, reset)
    begin
        if reset = '0' then
            cnt     <= 0;
            clk_out <= '0';
        elsif clk_in'event and clk_in = '1' then
            if cnt = DIV-1 then
                cnt <= 0;
            else
                cnt <= cnt + 1;
            end if;

            if cnt < DIV/2 then
                clk_out <= '1';
            else
                clk_out <= '0';
            end if;
        end if;
    end process;
end behavior;
