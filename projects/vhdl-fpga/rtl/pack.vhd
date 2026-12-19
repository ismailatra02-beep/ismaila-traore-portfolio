library ieee;
use ieee.std_logic_1164.all;

package pack is

    component HA is
        port (
            i1, i2 : in  std_logic;
            s, c   : out std_logic
        );
    end component;

    component FA is
        port (
            i1, i2, i3 : in  std_logic;
            s, c       : out std_logic
        );
    end component;

    component Ripple_Adder is
        generic (N : integer := 4);
        port (
            i1, i2 : in  std_logic_vector(N-1 downto 0);
            i3     : in  std_logic;
            s      : out std_logic_vector(N-1 downto 0);
            c      : out std_logic
        );
    end component;

    component SSD is
        port (
            in_SSD  : in  std_logic_vector(3 downto 0);
            out_SSD : out std_logic_vector(6 downto 0)
        );
    end component;

    component D_ff is
        port (
            clk, reset, d : in  std_logic;
            q             : out std_logic
        );
    end component;

    component Reg_N is
        generic (N : integer := 8);
        port (
            clk, reset : in  std_logic;
            d          : in  std_logic_vector(N-1 downto 0);
            q          : out std_logic_vector(N-1 downto 0)
        );
    end component;

    component Shift_Reg is
        generic (N : integer := 8);
        port (
            clk, reset, din : in  std_logic;
            q               : out std_logic_vector(N-1 downto 0);
            dout            : out std_logic
        );
    end component;

    component Counter is
        generic (M : integer := 10);
        port (
            clk, reset : in  std_logic;
            q          : out std_logic_vector(3 downto 0)
        );
    end component;

    component Freq_divider is
        generic (DIV : integer := 50000000);
        port (
            clk_in, reset : in  std_logic;
            clk_out       : out std_logic
        );
    end component;

end package pack;
