library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity BCD_conv is
    port (
        bin : in std_logic_vector(13 downto 0);
        bcd : out std_logic_vector(15 downto 0)
    );
end BCD_conv;

architecture behavior of BCD_conv is
begin
    -- Double Dabble : 4 chiffres BCD, pour 0 a 9999.
    process(bin)
        variable digits : unsigned(15 downto 0);
    begin
        digits := (others => '0');
        for i in 13 downto 0 loop
            for j in 0 to 3 loop
                if digits(4*j+3 downto 4*j) >= 5 then
                    digits(4*j+3 downto 4*j) := digits(4*j+3 downto 4*j) + 3;
                end if;
            end loop;
            digits := digits(14 downto 0) & bin(i);
        end loop;
        bcd <= std_logic_vector(digits);
    end process;
end behavior;
